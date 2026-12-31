/*
 * PawGram X — programmatic 24x24 vector icon helper.
 *
 * Renders crisp anti-aliased Material-style stroke/fill vector drawables
 * directly via Canvas + Path so no compiled drawable resources are required
 * inside patched Instagram APKs.
 */

package app.pawjects.pawgram.extension;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.ColorFilter;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.PixelFormat;
import android.graphics.Rect;
import android.graphics.RectF;
import android.graphics.drawable.Drawable;
import android.util.TypedValue;

/**
 * Zero-dependency 24x24 viewport vector icon factory for PawGram X menus.
 */
public final class PawIcons {

    public enum Icon {
        MENU_HEADER,
        SETTINGS,
        DEVELOPER,
        RESTART,
        CRASH_LOGS,
        CONFIG_FOLDER,
        IMPORT_EXPORT,
        EXPORT,
        IMPORT,
        MERGE,
        COPY_DEBUG,
        UPDATE,
        DOWNLOAD_BOT,
        TELEGRAM,
        WEBSITE,
        GIT_BRANCH,
        INFO,
        CHEVRON_RIGHT,
        SHARE,
        DELETE,
        CHECK,
        CHECK_CIRCLE,
        RADIO_ON,
        RADIO_OFF,
        DEVICE,
        TAG,
        MAP,
        CLONE
    }

    public static Drawable get(Context ctx, Icon icon, int color, int sizeDp) {
        int px = Math.round(TypedValue.applyDimension(
                TypedValue.COMPLEX_UNIT_DIP, sizeDp,
                ctx.getResources().getDisplayMetrics()));
        return new VectorDrawable24(icon, color, px);
    }

    private static final class VectorDrawable24 extends Drawable {

        private final Icon icon;
        private final int sizePx;
        private final Paint stroke;
        private final Paint fill;
        private final Path path = new Path();
        private final RectF rect = new RectF();

        VectorDrawable24(Icon icon, int color, int sizePx) {
            this.icon = icon;
            this.sizePx = sizePx;

            this.stroke = new Paint(Paint.ANTI_ALIAS_FLAG);
            this.stroke.setColor(color);
            this.stroke.setStyle(Paint.Style.STROKE);
            this.stroke.setStrokeWidth(1.9f);
            this.stroke.setStrokeCap(Paint.Cap.ROUND);
            this.stroke.setStrokeJoin(Paint.Join.ROUND);

            this.fill = new Paint(Paint.ANTI_ALIAS_FLAG);
            this.fill.setColor(color);
            this.fill.setStyle(Paint.Style.FILL);
        }

        @Override
        public int getIntrinsicWidth() {
            return sizePx;
        }

        @Override
        public int getIntrinsicHeight() {
            return sizePx;
        }

        @Override
        public void draw(Canvas canvas) {
            Rect bounds = getBounds();
            if (bounds.isEmpty()) {
                return;
            }
            float scale = Math.min(bounds.width(), bounds.height()) / 24f;
            float tx = bounds.left + (bounds.width() - 24f * scale) * 0.5f;
            float ty = bounds.top + (bounds.height() - 24f * scale) * 0.5f;

            canvas.save();
            canvas.translate(tx, ty);
            canvas.scale(scale, scale);

            path.reset();
            switch (icon) {
                case MENU_HEADER:
                    drawMenuHeader(canvas);
                    break;
                case SETTINGS:
                    drawSliders(canvas);
                    break;
                case DEVELOPER:
                    drawCodeBrackets(canvas);
                    break;
                case RESTART:
                    drawRestart(canvas);
                    break;
                case CRASH_LOGS:
                    drawBolt(canvas);
                    break;
                case CONFIG_FOLDER:
                    drawFolder(canvas);
                    break;
                case IMPORT_EXPORT:
                    drawSwapArrows(canvas);
                    break;
                case EXPORT:
                    drawUploadTray(canvas);
                    break;
                case IMPORT:
                    drawDownloadTray(canvas);
                    break;
                case MERGE:
                    drawPlusCircle(canvas);
                    break;
                case COPY_DEBUG:
                    drawClipboard(canvas);
                    break;
                case UPDATE:
                    drawUpdateCircle(canvas);
                    break;
                case DOWNLOAD_BOT:
                    drawDownloadTray(canvas);
                    break;
                case TELEGRAM:
                    drawPaperPlane(canvas);
                    break;
                case WEBSITE:
                    drawGlobe(canvas);
                    break;
                case GIT_BRANCH:
                    drawGitBranch(canvas);
                    break;
                case INFO:
                    drawInfo(canvas);
                    break;
                case CHEVRON_RIGHT:
                    drawChevronRight(canvas);
                    break;
                case SHARE:
                    drawShare(canvas);
                    break;
                case DELETE:
                    drawClose(canvas);
                    break;
                case CHECK:
                    drawCheck(canvas);
                    break;
                case CHECK_CIRCLE:
                    drawCheckCircle(canvas);
                    break;
                case RADIO_ON:
                    drawRadioOn(canvas);
                    break;
                case RADIO_OFF:
                    drawRadioOff(canvas);
                    break;
                case DEVICE:
                    drawDevice(canvas);
                    break;
                case TAG:
                    drawTag(canvas);
                    break;
                case MAP:
                    drawMap(canvas);
                    break;
                case CLONE:
                    drawClone(canvas);
                    break;
            }

            canvas.restore();
        }

        private void drawMenuHeader(Canvas c) {
            rect.set(2.5f, 2.5f, 21.5f, 21.5f);
            c.drawRoundRect(rect, 6f, 6f, stroke);
            c.drawLine(7f, 9f, 17f, 9f, stroke);
            c.drawLine(7f, 15f, 17f, 15f, stroke);
            c.drawCircle(10f, 9f, 1.9f, fill);
            c.drawCircle(14.5f, 15f, 1.9f, fill);
        }

        private void drawSliders(Canvas c) {
            c.drawLine(4f, 6f, 20f, 6f, stroke);
            c.drawLine(4f, 12f, 20f, 12f, stroke);
            c.drawLine(4f, 18f, 20f, 18f, stroke);
            c.drawCircle(8.5f, 6f, 2.1f, fill);
            c.drawCircle(15.5f, 12f, 2.1f, fill);
            c.drawCircle(10f, 18f, 2.1f, fill);
        }

        private void drawCodeBrackets(Canvas c) {
            path.moveTo(8.5f, 7f);
            path.lineTo(3.5f, 12f);
            path.lineTo(8.5f, 17f);
            c.drawPath(path, stroke);

            path.reset();
            path.moveTo(15.5f, 7f);
            path.lineTo(20.5f, 12f);
            path.lineTo(15.5f, 17f);
            c.drawPath(path, stroke);

            c.drawLine(13.5f, 5.5f, 10.5f, 18.5f, stroke);
        }

        private void drawRestart(Canvas c) {
            rect.set(4.5f, 4.5f, 19.5f, 19.5f);
            c.drawArc(rect, -35f, 290f, false, stroke);
            path.moveTo(18.5f, 4.5f);
            path.lineTo(19f, 9.2f);
            path.lineTo(14.3f, 8.7f);
            c.drawPath(path, stroke);
        }

        private void drawBolt(Canvas c) {
            path.moveTo(13.5f, 2.5f);
            path.lineTo(5.5f, 13.5f);
            path.lineTo(11.5f, 13.5f);
            path.lineTo(10.5f, 21.5f);
            path.lineTo(18.5f, 10.5f);
            path.lineTo(12.5f, 10.5f);
            path.close();
            c.drawPath(path, stroke);
        }

        private void drawFolder(Canvas c) {
            path.moveTo(3.5f, 7f);
            path.lineTo(9.2f, 7f);
            path.lineTo(11.2f, 9.2f);
            path.lineTo(20.5f, 9.2f);
            path.lineTo(20.5f, 18.5f);
            path.lineTo(3.5f, 18.5f);
            path.close();
            c.drawPath(path, stroke);
        }

        private void drawSwapArrows(Canvas c) {
            c.drawLine(7.5f, 5f, 7.5f, 19f, stroke);
            path.moveTo(4f, 8.5f);
            path.lineTo(7.5f, 5f);
            path.lineTo(11f, 8.5f);
            c.drawPath(path, stroke);

            c.drawLine(16.5f, 5f, 16.5f, 19f, stroke);
            path.reset();
            path.moveTo(13f, 15.5f);
            path.lineTo(16.5f, 19f);
            path.lineTo(20f, 15.5f);
            c.drawPath(path, stroke);
        }

        private void drawUploadTray(Canvas c) {
            c.drawLine(12f, 15f, 12f, 4.5f, stroke);
            path.moveTo(7.8f, 8.7f);
            path.lineTo(12f, 4.5f);
            path.lineTo(16.2f, 8.7f);
            c.drawPath(path, stroke);

            path.reset();
            path.moveTo(4.5f, 15f);
            path.lineTo(4.5f, 19.5f);
            path.lineTo(19.5f, 19.5f);
            path.lineTo(19.5f, 15f);
            c.drawPath(path, stroke);
        }

        private void drawDownloadTray(Canvas c) {
            c.drawLine(12f, 4.5f, 12f, 15f, stroke);
            path.moveTo(7.8f, 10.8f);
            path.lineTo(12f, 15f);
            path.lineTo(16.2f, 10.8f);
            c.drawPath(path, stroke);

            path.reset();
            path.moveTo(4.5f, 15f);
            path.lineTo(4.5f, 19.5f);
            path.lineTo(19.5f, 19.5f);
            path.lineTo(19.5f, 15f);
            c.drawPath(path, stroke);
        }

        private void drawPlusCircle(Canvas c) {
            c.drawCircle(12f, 12f, 8.5f, stroke);
            c.drawLine(12f, 8f, 12f, 16f, stroke);
            c.drawLine(8f, 12f, 16f, 12f, stroke);
        }

        private void drawClipboard(Canvas c) {
            rect.set(5f, 5.5f, 19f, 20.5f);
            c.drawRoundRect(rect, 2.2f, 2.2f, stroke);
            rect.set(8.5f, 3.2f, 15.5f, 7f);
            c.drawRoundRect(rect, 1.4f, 1.4f, stroke);
            c.drawLine(8.5f, 11.5f, 15.5f, 11.5f, stroke);
            c.drawLine(8.5f, 15.5f, 13.5f, 15.5f, stroke);
        }

        private void drawUpdateCircle(Canvas c) {
            c.drawCircle(12f, 12f, 8.5f, stroke);
            c.drawLine(12f, 7.5f, 12f, 15.5f, stroke);
            path.moveTo(8.5f, 12f);
            path.lineTo(12f, 15.5f);
            path.lineTo(15.5f, 12f);
            c.drawPath(path, stroke);
        }

        private void drawPaperPlane(Canvas c) {
            path.moveTo(21f, 4f);
            path.lineTo(3f, 11.2f);
            path.lineTo(9.8f, 13.8f);
            path.lineTo(17.5f, 7.5f);
            path.lineTo(12.2f, 14.8f);
            path.lineTo(16.8f, 19.5f);
            path.close();
            c.drawPath(path, stroke);
        }

        private void drawGlobe(Canvas c) {
            c.drawCircle(12f, 12f, 8.5f, stroke);
            rect.set(8f, 3.5f, 16f, 20.5f);
            c.drawOval(rect, stroke);
            c.drawLine(3.8f, 12f, 20.2f, 12f, stroke);
        }

        private void drawGitBranch(Canvas c) {
            c.drawCircle(7f, 6f, 2.2f, stroke);
            c.drawCircle(7f, 18f, 2.2f, stroke);
            c.drawCircle(17.5f, 7.5f, 2.2f, stroke);
            c.drawLine(7f, 8.2f, 7f, 15.8f, stroke);
            path.moveTo(17.5f, 9.7f);
            path.cubicTo(17.5f, 14f, 7f, 12f, 7f, 15.8f);
            c.drawPath(path, stroke);
        }

        private void drawInfo(Canvas c) {
            c.drawCircle(12f, 12f, 8.5f, stroke);
            c.drawLine(12f, 11f, 12f, 16.2f, stroke);
            c.drawCircle(12f, 7.6f, 1.15f, fill);
        }

        private void drawChevronRight(Canvas c) {
            path.moveTo(9.2f, 6.5f);
            path.lineTo(14.8f, 12f);
            path.lineTo(9.2f, 17.5f);
            c.drawPath(path, stroke);
        }

        private void drawShare(Canvas c) {
            c.drawCircle(17.5f, 6f, 2.2f, stroke);
            c.drawCircle(6.5f, 12f, 2.2f, stroke);
            c.drawCircle(17.5f, 18f, 2.2f, stroke);
            c.drawLine(8.5f, 10.9f, 15.5f, 7.1f, stroke);
            c.drawLine(8.5f, 13.1f, 15.5f, 16.9f, stroke);
        }

        private void drawClose(Canvas c) {
            c.drawLine(6.5f, 6.5f, 17.5f, 17.5f, stroke);
            c.drawLine(17.5f, 6.5f, 6.5f, 17.5f, stroke);
        }

        private void drawCheck(Canvas c) {
            path.moveTo(5f, 12.5f);
            path.lineTo(9.8f, 17.3f);
            path.lineTo(19f, 7.5f);
            c.drawPath(path, stroke);
        }

        private void drawCheckCircle(Canvas c) {
            c.drawCircle(12f, 12f, 8.5f, stroke);
            path.moveTo(8.3f, 12.3f);
            path.lineTo(10.9f, 14.9f);
            path.lineTo(15.9f, 9.6f);
            c.drawPath(path, stroke);
        }

        private void drawRadioOn(Canvas c) {
            c.drawCircle(12f, 12f, 8.5f, stroke);
            c.drawCircle(12f, 12f, 4.2f, fill);
        }

        private void drawRadioOff(Canvas c) {
            c.drawCircle(12f, 12f, 8.5f, stroke);
        }

        private void drawDevice(Canvas c) {
            rect.set(6.5f, 3f, 17.5f, 21f);
            c.drawRoundRect(rect, 2.2f, 2.2f, stroke);
            c.drawCircle(12f, 17.8f, 1f, fill);
        }

        private void drawTag(Canvas c) {
            path.moveTo(4f, 12f);
            path.lineTo(12f, 4f);
            path.lineTo(20f, 4f);
            path.lineTo(20f, 12f);
            path.lineTo(12f, 20f);
            path.close();
            c.drawPath(path, stroke);
            c.drawCircle(15.8f, 8.2f, 1.3f, fill);
        }

        private void drawMap(Canvas c) {
            rect.set(3.5f, 4.5f, 20.5f, 19.5f);
            c.drawRoundRect(rect, 2.2f, 2.2f, stroke);
            c.drawLine(9.5f, 4.5f, 9.5f, 19.5f, stroke);
            c.drawLine(6.2f, 9.2f, 7.2f, 9.2f, stroke);
            c.drawLine(6.2f, 13.2f, 7.2f, 13.2f, stroke);
            c.drawLine(12.2f, 9.2f, 17.5f, 9.2f, stroke);
            c.drawLine(12.2f, 13.2f, 17.5f, 13.2f, stroke);
        }

        private void drawClone(Canvas c) {
            rect.set(8.5f, 8.5f, 20f, 20f);
            c.drawRoundRect(rect, 2.4f, 2.4f, stroke);
            path.moveTo(15.5f, 8.5f);
            path.lineTo(15.5f, 6.2f);
            path.quadTo(15.5f, 4f, 13.3f, 4f);
            path.lineTo(6.2f, 4f);
            path.quadTo(4f, 4f, 4f, 6.2f);
            path.lineTo(4f, 13.3f);
            path.quadTo(4f, 15.5f, 6.2f, 15.5f);
            path.lineTo(8.5f, 15.5f);
            c.drawPath(path, stroke);
        }

        @Override
        public void setAlpha(int alpha) {
            stroke.setAlpha(alpha);
            fill.setAlpha(alpha);
            invalidateSelf();
        }

        @Override
        public void setColorFilter(ColorFilter colorFilter) {
            stroke.setColorFilter(colorFilter);
            fill.setColorFilter(colorFilter);
            invalidateSelf();
        }

        @Override
        @SuppressWarnings("deprecation")
        public int getOpacity() {
            return PixelFormat.TRANSLUCENT;
        }
    }

    private PawIcons() {
    }
}
