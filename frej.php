<?php
namespace Grav\Theme;

use Grav\Common\Theme;

class Frej extends Theme
{
    public static function getSubscribedEvents()
    {
        return [
            'onOutputGenerated' => ['onOutputGenerated', 0],
            'onTwigSiteVariables' => ['onTwigSiteVariables', 0],
        ];
    }

    // Changes whenever the design files change, so browsers never keep an old stylesheet or script.
    public function onTwigSiteVariables()
    {
        $v = '';
        foreach (['css/site.css', 'css/fonts.css', 'js/site.js'] as $f) {
            $v .= (string) @md5_file(__DIR__ . '/' . $f);
        }
        $this->grav['twig']->twig_vars['design_version'] = substr(md5($v), 0, 10);
    }

    // Typewriter punctuation: straight quotation marks, apostrophes and minute/second marks in everything the site prints.
    public function onOutputGenerated()
    {
        if ($this->isAdmin()) {
            return;
        }
        $out = $this->grav->output;
        if (!is_string($out) || stripos($out, '<html') === false) {
            return;
        }
        $this->grav->output = str_replace(
            ["\u{201C}", "\u{201D}", "\u{2018}", "\u{2019}", "\u{2033}", "\u{2032}"],
            ['&quot;', '&quot;', '&#39;', '&#39;', '&quot;', '&#39;'],
            $out
        );
    }
}
