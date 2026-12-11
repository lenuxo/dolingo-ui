# Source and attribution

The React components began with the official shadcn/ui Base UI Maia registry, retrieved on 2026-12-10 with the shadcn 4.24.1 CLI and its Lucide icon transform. The upstream MIT notice is preserved in LICENSE. Source: https://github.com/shadcn-ui/ui

Dolingo UI contributes the light and dark palettes, control surfaces, typography choices, component adjustments, and registry packaging. Runtime packages are installed separately by the CLI and retain their own licenses.

The Card gallery photo is by [Pascal Debrunner](https://unsplash.com/photos/a-lake-surrounded-by-trees-and-a-mountain-BtMu8YbfFjQ) and is used under the [Unsplash License](https://unsplash.com/license).

The repository link uses the GitHub mark from [GitHub Octicons](https://github.com/primer/octicons), distributed under the [MIT License](https://github.com/primer/octicons/blob/main/LICENSE).

The website's Chinese display font, Dolingo CJK Heavy, is a renamed WOFF2 subset of [Resource Han Rounded CN Heavy v0.990](https://github.com/CyanoHao/Resource-Han-Rounded/releases/tag/v0.990), distributed under the [SIL Open Font License 1.1](preview/public/fonts/OFL.txt). The subset includes the CJK characters in the website and component source. To refresh it after copy changes, install `fonttools[woff]` and run `python3 preview/assets/fonts/subset.py /path/to/ResourceHanRoundedCN-Heavy.ttf` from the repository root.
