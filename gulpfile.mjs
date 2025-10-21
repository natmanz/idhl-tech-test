import gulp from "gulp";
import dartSass from "sass";
import gulpSass from "gulp-sass";
import autoprefixer from "gulp-autoprefixer";
import cleanCSS from "gulp-clean-css";
import rename from "gulp-rename";
import sourcemaps from "gulp-sourcemaps";
import browserSync from "browser-sync";

const sass = gulpSass(dartSass);
const server = browserSync.create();

// Paths
const paths = {
  scss: "src/scss/**/*.scss",
  css: "dist/css",
  html: "src/**/*.html",
  js: "src/js/**/*.js",
  images: "src/images/**/*.{png,jpg,jpeg,svg,gif,webp}",
};

// Compile SCSS → CSS
export const styles = () => {
  return gulp
    .src("src/scss/main.scss", { allowEmpty: true })
    .pipe(sourcemaps.init())
    .pipe(sass().on("error", sass.logError))
    .pipe(autoprefixer())
    .pipe(cleanCSS({ compatibility: "ie11" }))
    .pipe(rename({ suffix: ".min" }))
    .pipe(sourcemaps.write("."))
    .pipe(gulp.dest(paths.css))
    .pipe(server.stream());
};

// Copy HTML to dist
export const html = () => {
  return gulp.src(paths.html).pipe(gulp.dest("dist"));
};

// Copy JS to dist
export const scripts = () => {
  return gulp.src(paths.js).pipe(gulp.dest("dist/js"));
};

// Copy images to dist
export const images = () => {
  return gulp
    .src(paths.images, { allowEmpty: true, encoding: false })
    .pipe(gulp.dest("dist/images"))
    .pipe(server.stream());
};

// Reload BrowserSync
export const reload = (done) => {
  server.reload();
  done();
};

// Watch for changes and serve
export const serve = () => {
  server.init({
    server: {
      baseDir: "dist",
    },
    index: "index.html",
    open: false,
    notify: false,
  });

  gulp.watch(paths.scss, styles);
  gulp.watch(paths.html, gulp.series(html, reload));
  gulp.watch(paths.js, gulp.series(scripts, reload));
  gulp.watch(paths.images, gulp.series(images, reload));
};

// Build task
export const build = gulp.series(html, styles, scripts, images);

// Default task
export default gulp.series(build, serve);
