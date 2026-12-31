/*
 * PawGram X — quick menu sheet shown on home long press.
 *
 * Based on Instafel (https://github.com/mamiiblt/instafel, MIT License).
 */

package app.pawjects.pawgram.extension;

import android.app.Activity;
import android.app.Dialog;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.GradientDrawable;
import android.text.TextUtils;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

import app.pawjects.pawgram.extension.activity.PawGramBuildInfoActivity;
import app.pawjects.pawgram.extension.activity.PawGramMiscActivity;

/**
 * Bottom sheet with the quick actions of the PawGram menu.
 */
public class PawGramHomeSheet {

    private static final String TAG = "PawGramMenu";

    private final Activity act;
    private final PawGramUi ui;
    private Dialog sheetDialog;

    public PawGramHomeSheet(Activity act) {
        this.act = act;
        this.ui = new PawGramUi(act);
    }

    public void buildAndShowDialog() {
        try {
            sheetDialog = buildSheet();
            sheetDialog.show();
            Log.d(TAG, "PawGram menu sheet shown");
        } catch (Throwable t) {
            Log.e(TAG, "Failed to build or show PawGram menu sheet", t);
            PawGramInit.reportError(act, t);
            PawGramInit.showToast(act, "Menu error: " + t.getClass().getSimpleName());
        }
    }

    private Dialog buildSheet() {
        Dialog dialog = new Dialog(act);
        dialog.requestWindowFeature(Window.FEATURE_NO_TITLE);
        dialog.setCancelable(true);
        dialog.setCanceledOnTouchOutside(true);

        GradientDrawable bg = new GradientDrawable();
        bg.setColor(ui.background());
        bg.setStroke(ui.dp(1), ui.cardBorderColor());
        bg.setCornerRadii(new float[]{
                ui.dp(28), ui.dp(28),
                ui.dp(28), ui.dp(28),
                ui.dp(28), ui.dp(28),
                ui.dp(28), ui.dp(28)
        });

        LinearLayout root = new LinearLayout(act);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(ui.dp(16), ui.dp(16), ui.dp(16), ui.dp(16));
        root.setBackground(bg);
        root.addView(buildSheetContent());

        dialog.setContentView(root);
        Window window = dialog.getWindow();
        if (window != null) {
            window.setLayout(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.WRAP_CONTENT
            );
            window.setGravity(Gravity.BOTTOM);
            window.setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));
            window.setWindowAnimations(android.R.style.Animation_Dialog);
        }
        return dialog;
    }

    private LinearLayout buildSheetContent() {
        LinearLayout root = new LinearLayout(act);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setLayoutParams(new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));
        root.setOnClickListener(v -> dismissSheetDialog());

        LinearLayout header = new LinearLayout(act);
        header.setOrientation(LinearLayout.HORIZONTAL);
        header.setGravity(Gravity.CENTER_VERTICAL);
        header.setPadding(ui.dp(15), ui.dp(12), ui.dp(15), ui.dp(12));
        header.setLayoutParams(new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
        ));

        ImageView headerIcon = new ImageView(act);
        headerIcon.setImageDrawable(
                PawIcons.get(act, PawIcons.Icon.MENU_HEADER, ui.textColor(), 26));
        headerIcon.setScaleType(ImageView.ScaleType.FIT_CENTER);
        LinearLayout.LayoutParams iconLp = new LinearLayout.LayoutParams(
                ui.dp(32), ui.dp(32));
        iconLp.rightMargin = ui.dp(14);
        headerIcon.setLayoutParams(iconLp);

        LinearLayout headerText = new LinearLayout(act);
        headerText.setOrientation(LinearLayout.VERTICAL);

        TextView title = new TextView(act);
        title.setText(PawGramEnv.APP_NAME + " Menu");
        title.setTextColor(ui.textColor());
        title.setTextSize(20);
        title.setTypeface(Typeface.DEFAULT_BOLD);
        headerText.addView(title);

        TextView headerSub = new TextView(act);
        headerSub.setText(PawGramEnv.BUILD_TAG + " \u2022 " + PawGramEnv.getIgVersion(act));
        headerSub.setTextColor(ui.subTextColor());
        headerSub.setTextSize(12);
        headerText.addView(headerSub);

        header.addView(headerIcon);
        header.addView(headerText);
        root.addView(header);

        root.addView(sheetItem(
                PawIcons.Icon.SETTINGS,
                "Open " + PawGramEnv.APP_NAME + " Settings",
                v -> {
                    dismissSheetDialog();
                    PawGramInit.startPawGramMenu(act);
                }));

        root.addView(sheetItem(
                PawIcons.Icon.DEVELOPER,
                "Open Developers Options",
                v -> openDeveloperOptions()));

        root.addView(sheetItem(
                PawIcons.Icon.CONFIG_FOLDER,
                "Config File Settings",
                v -> {
                    dismissSheetDialog();
                    act.startActivity(new Intent(act, PawGramMiscActivity.class));
                }));

        root.addView(sheetItem(
                PawIcons.Icon.TAG,
                "Build Info & Diagnostics",
                v -> {
                    dismissSheetDialog();
                    act.startActivity(new Intent(act, PawGramBuildInfoActivity.class));
                }));

        root.addView(sheetItem(
                PawIcons.Icon.RESTART,
                "Restart App",
                v -> PawGramInit.restartApp(act)));

        return root;
    }

    /**
     * Opens the employee options (developer options).
     *
     * Replaced at patch time by the "Add PawGram menu" patch with the app's
     * own FragmentNavigator navigation code.
     */
    public void openDeveloperOptions() {
        Log.e(TAG, "openDeveloperOptions placeholder called (hook not replaced)");
        PawGramInit.showToast(act, "Developer options are not unlocked");
    }

    public void dismissSheetDialog() {
        if (sheetDialog != null && sheetDialog.isShowing()) {
            sheetDialog.dismiss();
        }
    }

    private LinearLayout sheetItem(PawIcons.Icon iconType, String text,
                                   View.OnClickListener onClickListener) {
        int minH = ui.dp(52);
        int padV = ui.dp(13);

        LinearLayout item = new LinearLayout(act);
        item.setOrientation(LinearLayout.HORIZONTAL);
        item.setGravity(Gravity.CENTER_VERTICAL);
        item.setMinimumHeight(minH);
        item.setPadding(ui.dp(15), padV, ui.dp(15), padV);
        item.setBackground(ui.selectableRowBackground(14));
        item.setClickable(true);
        item.setFocusable(true);
        item.setOnClickListener(v ->
                PawGramInit.safeRun(act, () -> onClickListener.onClick(v)));

        ImageView icon = new ImageView(act);
        icon.setImageDrawable(PawIcons.get(act, iconType, ui.textColor(), 22));
        icon.setScaleType(ImageView.ScaleType.FIT_CENTER);
        icon.setLayoutParams(new LinearLayout.LayoutParams(ui.dp(24), ui.dp(24)));

        TextView tv = new TextView(act);
        tv.setText(text);
        tv.setTextSize(16);
        tv.setTextColor(ui.textColor());
        tv.setMaxLines(1);
        tv.setEllipsize(TextUtils.TruncateAt.END);
        LinearLayout.LayoutParams tvLp = new LinearLayout.LayoutParams(
                0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f);
        tvLp.leftMargin = ui.dp(14);
        tv.setLayoutParams(tvLp);

        ImageView chevron = new ImageView(act);
        chevron.setImageDrawable(
                PawIcons.get(act, PawIcons.Icon.CHEVRON_RIGHT, ui.subTextColor(), 18));
        chevron.setScaleType(ImageView.ScaleType.FIT_CENTER);
        LinearLayout.LayoutParams chevLp = new LinearLayout.LayoutParams(ui.dp(18), ui.dp(18));
        chevLp.leftMargin = ui.dp(8);
        chevron.setLayoutParams(chevLp);

        item.addView(icon);
        item.addView(tv);
        item.addView(chevron);

        return item;
    }
}
