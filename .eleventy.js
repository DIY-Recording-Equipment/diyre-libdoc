// START 11TY imports
import eleventyNavigationPlugin             from "@11ty/eleventy-navigation";
import { InputPathToUrlTransformPlugin }    from "@11ty/eleventy";
import { eleventyImageTransformPlugin }     from "@11ty/eleventy-img";
import { EleventyHtmlBasePlugin }           from "@11ty/eleventy";
import pluginRss                            from "@11ty/eleventy-plugin-rss";
// END 11TY imports

// START LibDoc imports
import libdocConfig                         from "./_data/libdocConfig.js";
import libdocFunctions                      from "./_data/libdocFunctions.js";
// END LibDoc imports

// START markdown-it imports
import markdownItAttrs                      from "markdown-it-attrs";
// END markdown-it imports

export default function(eleventyConfig) {
    // Configure markdown-it with attrs plugin
    eleventyConfig.amendLibrary("md", mdLib => mdLib.use(markdownItAttrs));
    // Enable passthrough copy files to trigger rebuilds during --serve
    eleventyConfig.setServerPassthroughCopyBehavior("passthrough");

    // START PLUGINS
    eleventyConfig.addPlugin(EleventyHtmlBasePlugin);
    eleventyConfig.addPlugin(InputPathToUrlTransformPlugin);
    eleventyConfig.addPlugin(eleventyNavigationPlugin);
    eleventyConfig.addPlugin(eleventyImageTransformPlugin, libdocFunctions.pluginsParameters.eleventyImageTransform());
    eleventyConfig.addPlugin(pluginRss);
    // END PLUGINS

    // START FILTERS
    eleventyConfig.addAsyncFilter("autoids", libdocFunctions.filters.autoids);
    eleventyConfig.addAsyncFilter("embed", libdocFunctions.filters.embed);
    eleventyConfig.addAsyncFilter("cleanup", libdocFunctions.filters.cleanup);
    eleventyConfig.addAsyncFilter("dateString", libdocFunctions.filters.dateString);
    eleventyConfig.addAsyncFilter("datePrefixText", libdocFunctions.filters.datePrefixText);
    eleventyConfig.addAsyncFilter("toc", libdocFunctions.filters.toc);
    eleventyConfig.addAsyncFilter("sanitizeJSON", libdocFunctions.filters.sanitizeJson);
    eleventyConfig.addAsyncFilter("gitLastModifiedDate", libdocFunctions.filters.gitLastModifiedDate);
    // END FILTERS

    // START COLLECTIONS
    eleventyConfig.addCollection("myTags", libdocFunctions.collections.myTags);
    eleventyConfig.addCollection("postsByDateDescending", libdocFunctions.collections.postsByDateDescending);
    // END COLLECTIONS

    // START SHORTCODES
    eleventyConfig.addShortcode("year", libdocFunctions.shortcodes.year);
    eleventyConfig.addShortcode("alert", libdocFunctions.shortcodes.alert);
    eleventyConfig.addPairedShortcode("alertAlt", libdocFunctions.shortcodes.alert);
    eleventyConfig.addShortcode("embed", libdocFunctions.shortcodes.embed);
    eleventyConfig.addShortcode("icomoon", libdocFunctions.shortcodes.icomoon);
    eleventyConfig.addShortcode("icon", libdocFunctions.shortcodes.icon);
    eleventyConfig.addShortcode("iconCard", libdocFunctions.shortcodes.iconCard);
    eleventyConfig.addShortcode("tool", libdocFunctions.shortcodes.tool);
    eleventyConfig.addShortcode("lightbox", libdocFunctions.shortcodes.lightbox);
    eleventyConfig.addPairedShortcode("stepBlock", libdocFunctions.shortcodes.stepBlock);
    eleventyConfig.addPairedShortcode("sandbox", libdocFunctions.shortcodes.sandbox);
    eleventyConfig.addPairedShortcode("sandboxFile", libdocFunctions.shortcodes.sandboxFile);
    eleventyConfig.addShortcode("feedbackForm", libdocFunctions.shortcodes.feedbackForm);
    eleventyConfig.addShortcode("safetyPrecautions", libdocFunctions.shortcodes.safetyPrecautions);
    eleventyConfig.addShortcode("resCalc", libdocFunctions.shortcodes.resCalc);
    eleventyConfig.addShortcode("stepParts", libdocFunctions.shortcodes.stepParts);
    eleventyConfig.addShortcode("stepResistors", libdocFunctions.shortcodes.stepResistors);
    eleventyConfig.addShortcode("checks", libdocFunctions.shortcodes.checks);
    // END SHORTCODES

    // START FILE COPY
    eleventyConfig.addPassthroughCopy("assets");
    eleventyConfig.addPassthroughCopy("core/assets");
    eleventyConfig.addPassthroughCopy("favicon.png");
    eleventyConfig.addPassthroughCopy(".htaccess");
    // Cloudflare Pages redirects (the .htaccess rewrites, for Pages)
    eleventyConfig.addPassthroughCopy("_redirects");
    // Support-form backend: plain PHP + vendored PHPMailer, copied through
    // untouched (no templating) so SiteGround's PHP layer can execute it.
    // mail-config.php (SMTP credentials) is deliberately NOT listed here —
    // see mail-config.example.php.
    eleventyConfig.addPassthroughCopy("support-form-handler.php");
    eleventyConfig.addPassthroughCopy("phpmailer");
    // END FILE COPY

    return {
        pathPrefix: libdocConfig.htmlBasePathPrefix
    }
};