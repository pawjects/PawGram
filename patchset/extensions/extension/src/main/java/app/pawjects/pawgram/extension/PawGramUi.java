/*
 * PawGram X — shared UI helpers.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 * The menu UI is built programmatically so the extension does not have to
 * ship compiled resources.
 */

package app.pawjects.pawgram.extension;

import android.content.Context;
import android.content.res.ColorStateList;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.os.Build;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

/**
 * Theme colors and view factories shared by every PawGram menu screen.
 */
public final class PawGramUi {

    public static final int COLOR_AMOLED_BACKGROUND = Color.BLACK;
    public static final int COLOR_AMOLED_TILE = Color.parseColor("#121214");
    public static final int COLOR_AMOLED_BORDER = Color.parseColor("#26262a");

    public static final int COLOR_DARK_BACKGROUND = Color.parseColor("#141516");
    public static final int COLOR_DARK_TILE = Color.parseColor("#25282d");
    public static final int COLOR_DARK_BORDER = Color.parseColor("#32363d");
    public static final int COLOR_DARK_TEXT = Color.WHITE;
    public static final int COLOR_DARK_SUB_TEXT = Color.parseColor("#9aa0a6");

    public static final int COLOR_LIGHT_BACKGROUND = Color.parseColor("#f5f4f3");
    public static final int COLOR_LIGHT_TILE = Color.WHITE;
    public static final int COLOR_LIGHT_BORDER = Color.parseColor("#e5e3e0");
    public static final int COLOR_LIGHT_TEXT = Color.parseColor("#1b1b1b");
    public static final int COLOR_LIGHT_SUB_TEXT = Color.parseColor("#6e7278");

    public static final int COLOR_ACCENT = Color.parseColor("#E1306C");
    public static final int COLOR_DESTRUCTIVE = Color.parseColor("#E53935");

    private final Context ctx;
    private final boolean dark;
    private final boolean amoled;

    public PawGramUi(Context ctx) {
        this.ctx = ctx;
        int nightMode = ctx.getResources().getConfiguration().uiMode
                & Configuration.UI_MODE_NIGHT_MASK;
        this.dark = nightMode == Configuration.UI_MODE_NIGHT_YES;
        this.amoled = this.dark;
    }

    public boolean isDark() {
        return dark;
    }

    public boolean isAmoled() {
        return amoled;
    }

    public int background() {
        if (!dark) {
            return COLOR_LIGHT_BACKGROUND;
        }
        return amoled ? COLOR_AMOLED_BACKGROUND : COLOR_DARK_BACKGROUND;
    }

    public int tileColor() {
        if (!dark) {
            return COLOR_LIGHT_TILE;
        }
        return amoled ? COLOR_AMOLED_TILE : COLOR_DARK_TILE;
    }

    public int cardBorderColor() {
        if (!dark) {
            return COLOR_LIGHT_BORDER;
        }
        return amoled ? COLOR_AMOLED_BORDER : COLOR_DARK_BORDER;
    }

    public int textColor() {
        return dark ? COLOR_DARK_TEXT : COLOR_LIGHT_TEXT;
    }

    public int subTextColor() {
        return dark ? COLOR_DARK_SUB_TEXT : COLOR_LIGHT_SUB_TEXT;
    }

    public int rippleColor() {
        return dark ? Color.argb(40, 255, 255, 255) : Color.argb(24, 0, 0, 0);
    }

    public int dp(int value) {
        return (int) TypedValue.applyDimension(
                TypedValue.COMPLEX_UNIT_DIP, value,
                ctx.getResources().getDisplayMetrics());
    }

    /** Rounded tile background with a crisp 1dp border for dark/AMOLED contrast. */
    public GradientDrawable tileBackground() {
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(tileColor());
        bg.setCornerRadius(dp(16));
        bg.setStroke(dp(1), cardBorderColor());
        return bg;
    }

    /** Wraps a background drawable in a RippleDrawable on API 21+ for tactile feedback. */
    public Drawable withRipple(Drawable content, int cornerRadiusDp) {
        if (Build.VERSION.SDK_INT >= 21) {
            GradientDrawable mask = new GradientDrawable();
            mask.setColor(Color.WHITE);
            mask.setCornerRadius(dp(cornerRadiusDp));
            return new RippleDrawable(ColorStateList.valueOf(rippleColor()), content, mask);
        }
        return content;
    }

    /** Transparent rounded ripple background for rows inside dialogs and bottom sheets. */
    public Drawable selectableRowBackground(int cornerRadiusDp) {
        return withRipple(null, cornerRadiusDp);
    }

    /** The scrollable content column every menu page uses. */
    public ScrollView pageContent(LinearLayout content) {
        ScrollView scroll = new ScrollView(ctx);
        scroll.setLayoutParams(new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.MATCH_PARENT));
        scroll.setFillViewport(true);
        scroll.addView(content);
        return scroll;
    }

    /**
     * Pads the page root by the system bar insets so titles and tiles never
     * sit under the status bar or navigation bar (Android 15+ edge-to-edge).
     */
    public static void applySystemBarInsets(View root) {
        if (Build.VERSION.SDK_INT >= 30) {
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets bars = insets.getInsets(
                        WindowInsets.Type.statusBars()
                                | WindowInsets.Type.navigationBars()
                                | WindowInsets.Type.displayCutout());
                v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsets.CONSUMED;
            });
        } else {
            root.setFitsSystemWindows(true);
        }
    }

    /** Page title above the content column. */
    public TextView pageTitle(String text) {
        TextView title = new TextView(ctx);
        title.setText(text);
        title.setTextColor(textColor());
        title.setTextSize(24);
        title.setTypeface(Typeface.DEFAULT_BOLD);
        title.setGravity(Gravity.CENTER_VERTICAL);
        title.setPadding(dp(20), dp(16), dp(20), dp(10));
        return title;
    }

    /**
     * A single tap row of a menu page using a crisp 24x24 vector icon.
     */
    public LinearLayout tile(PawIcons.Icon icon, String title, String subtitle,
                             boolean showChevron, View.OnClickListener onClick) {
        return buildTile(icon, textColor(), title, textColor(), subtitle,
                null, false, showChevron, onClick);
    }

    /**
     * A tap row displaying a right-aligned value label (e.g. "System", "On", "Off").
     */
    public LinearLayout tileWithValue(PawIcons.Icon icon, String title, String subtitle,
                                      String value, boolean valueAccent,
                                      View.OnClickListener onClick) {
        return buildTile(icon, textColor(), title, textColor(), subtitle,
                value, valueAccent, false, onClick);
    }

    /**
     * A destructive-styled action tile (used for confirmed delete operations).
     */
    public LinearLayout destructiveTile(PawIcons.Icon icon, String title, String subtitle,
                                        View.OnClickListener onClick) {
        return buildTile(icon, COLOR_DESTRUCTIVE, title, COLOR_DESTRUCTIVE, subtitle,
                null, false, false, onClick);
    }

    private LinearLayout buildTile(PawIcons.Icon icon, int iconTint,
                                   String title, int titleTint, String subtitle,
                                   String value, boolean valueAccent,
                                   boolean showChevron, View.OnClickListener onClick) {
        int radiusDp = 16;
        int padV = dp(14);
        int marginV = dp(6);

        LinearLayout tile = new LinearLayout(ctx);
        tile.setOrientation(LinearLayout.HORIZONTAL);
        tile.setGravity(Gravity.CENTER_VERTICAL);
        tile.setMinimumHeight(dp(54));
        tile.setPadding(dp(18), padV, dp(18), padV);

        GradientDrawable baseBg = tileBackground();
        tile.setBackground(onClick != null ? withRipple(baseBg, radiusDp) : baseBg);

        LinearLayout.LayoutParams tileLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT);
        tileLp.setMargins(0, marginV, 0, marginV);
        tile.setLayoutParams(tileLp);

        if (icon != null) {
            ImageView iconView = new ImageView(ctx);
            iconView.setImageDrawable(PawIcons.get(ctx, icon, iconTint, 22));
            iconView.setScaleType(ImageView.ScaleType.FIT_CENTER);
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(24), dp(24));
            lp.rightMargin = dp(14);
            iconView.setLayoutParams(lp);
            tile.addView(iconView);
        }

        LinearLayout textBox = new LinearLayout(ctx);
        textBox.setOrientation(LinearLayout.VERTICAL);
        textBox.setLayoutParams(new LinearLayout.LayoutParams(
                0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

        TextView titleView = new TextView(ctx);
        titleView.setText(title);
        titleView.setTextColor(titleTint);
        titleView.setTextSize(16);
        textBox.addView(titleView);

        if (subtitle != null && !subtitle.isEmpty()) {
            TextView subtitleView = new TextView(ctx);
            subtitleView.setText(subtitle);
            subtitleView.setTextColor(subTextColor());
            subtitleView.setTextSize(13);
            textBox.addView(subtitleView);
        }

        tile.addView(textBox);

        if (value != null && !value.isEmpty()) {
            TextView valueView = new TextView(ctx);
            valueView.setText(value);
            valueView.setTextSize(12);
            valueView.setTypeface(Typeface.DEFAULT_BOLD);
            valueView.setTextColor(valueAccent ? COLOR_ACCENT : subTextColor());
            valueView.setPadding(dp(10), dp(4), dp(10), dp(4));

            GradientDrawable badgeBg = new GradientDrawable();
            badgeBg.setCornerRadius(dp(10));
            badgeBg.setColor(valueAccent
                    ? Color.argb(dark ? 44 : 26, 225, 48, 108)
                    : Color.argb(dark ? 28 : 18, 142, 146, 152));
            valueView.setBackground(badgeBg);

            LinearLayout.LayoutParams valLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT,
                    LinearLayout.LayoutParams.WRAP_CONTENT);
            valLp.leftMargin = dp(10);
            valueView.setLayoutParams(valLp);
            tile.addView(valueView);
        } else if (showChevron) {
            ImageView trailingView = new ImageView(ctx);
            trailingView.setImageDrawable(
                    PawIcons.get(ctx, PawIcons.Icon.CHEVRON_RIGHT, subTextColor(), 20));
            trailingView.setScaleType(ImageView.ScaleType.FIT_CENTER);
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(20), dp(20));
            lp.leftMargin = dp(10);
            trailingView.setLayoutParams(lp);
            tile.addView(trailingView);
        }

        if (onClick != null) {
            tile.setClickable(true);
            tile.setFocusable(true);
            tile.setOnClickListener(onClick);
        }

        return tile;
    }

    /** A section heading between tiles. */
    public TextView sectionTitle(String text) {
        TextView title = new TextView(ctx);
        title.setText(text);
        title.setTextColor(subTextColor());
        title.setTextSize(13);
        title.setTypeface(Typeface.DEFAULT_BOLD);
        title.setPadding(dp(20), dp(16), dp(20), dp(4));
        return title;
    }

    /** Selectable monospace card used for stack traces and diagnostic snippets. */
    public LinearLayout monospaceBlock(String text) {
        LinearLayout card = new LinearLayout(ctx);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setBackground(tileBackground());
        card.setPadding(dp(14), dp(12), dp(14), dp(12));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.setMargins(0, dp(6), 0, dp(6));
        card.setLayoutParams(lp);

        TextView traceView = new TextView(ctx);
        traceView.setText(text == null || text.isEmpty() ? "(No stack trace recorded)" : text);
        traceView.setTextColor(textColor());
        traceView.setTypeface(Typeface.MONOSPACE);
        traceView.setTextSize(11);
        traceView.setLineSpacing(dp(2), 1f);
        traceView.setTextIsSelectable(true);
        card.addView(traceView);
        return card;
    }

    /** Multi-line text block used on about and empty-state screens. */
    public TextView paragraph(String text) {
        TextView view = new TextView(ctx);
        view.setText(text);
        view.setTextColor(textColor());
        view.setTextSize(14);
        view.setLineSpacing(dp(2), 1f);
        view.setPadding(dp(20), dp(8), dp(20), dp(8));
        return view;
    }
}
