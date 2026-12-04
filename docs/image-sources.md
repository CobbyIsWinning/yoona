# Image sources

Images are stored locally in `public/images` so the page does not depend on remote image hosts at runtime. The technical jacket illustration is an original SVG component.

## Press journal

The `/press` journal reworks selected coverage linked from https://www.yoona.ai/press, reviewed on 3 December 2026. Text uses published archive headlines and excerpts; external coverage includes a local excerpt with the publisher link underneath, while the Yoona-hosted article retains its original wording locally. Article dates refer to the original coverage. Images are displayed in their original colors; Next Image generates responsive delivery sizes. Publication names in the press strip are text labels, not recreated logo assets. The Yoonaverse explainer reuses the event artwork below and identifies it as archival material from July 2023.

| Local file             | Original article image                                                                                                                         |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `press/google.jpg`     | https://storage.googleapis.com/gweb-uniblog-publish-prod/images/Keyword_-_WF_IMG.width-1300.png — Google / The Keyword                         |
| `press/techstars.jpg`  | https://cdn.bfldr.com/9FSST7VV/as/sxp8ng6j73kj39jc3bhj6bwc/AI_image?auto=webp&format=png — Techstars                                           |
| `press/techbook.jpg`   | https://cdn.book-family.de/techbook/data/uploads/2023/07/yoona_anna-franziska-michel_techbook.jpg — TECHBOOK / Yoona                           |
| `press/yoonaverse.jpg` | https://www.fashionstreet-berlin.de/wp-content/uploads/2023/07/yoonaverse-4-Banner-horizontal.jpg — Yoonaverse / PR via Fashionstreet Berlin   |
| `press/berlin.jpg`     | https://cmk.tagesspiegel.de/;pass/assets/styles/1080p/public/2023-10/Foto%20YOONA.AI_.jpg?itok=pez_0uYa — Yoona / Tagesspiegel partner feature |
| `press/design.jpg`     | https://ioplus.nl/archive/wp-content/uploads/2022/07/Pixabay-Mary-Black_art.jpg — Pixabay / Mary Black via Innovation Origins                  |

The founder feature reuses `team/anna-franziska-michel.png`, documented below. The unmodified original founder story PDF is stored at `public/press/yoona-founder-story.pdf`, from https://www.yoona.ai/s/Founders-Story-2-24zg.pdf.

| Local file                   | Source                                                                                                                                                                                                   |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| editorial-street.jpg         | https://images.unsplash.com/photo-1539109136881-3be0616acf4b                                                                                                                                             |
| editorial-dress.jpg          | https://images.unsplash.com/photo-1539008835657-9e8e9680c956                                                                                                                                             |
| editorial-details.jpg        | https://images.unsplash.com/photo-1551163943-3f6a855d1153                                                                                                                                                |
| creative-team.jpg            | https://images.unsplash.com/photo-1483985988355-763728e1935b                                                                                                                                             |
| fashion-archive.jpg          | https://images.unsplash.com/photo-1532453288672-3a27e9be9efd                                                                                                                                             |
| garment-jacket.jpg           | https://images.unsplash.com/photo-1591047139829-d91aecb6caea                                                                                                                                             |
| pinterest-outfit-flatlay.jpg | User-supplied pin: https://www.pinterest.com/pin/854487729346245262/; the pin credits @raspberryai_fashion. Original image: https://i.pinimg.com/originals/cd/5a/08/cd5a0847b9c1dffb3cc9b3b392c17c0a.jpg |
| yoona-team.jpg               | Anna Franziska Michel portrait, from https://www.yoona.ai/about                                                                                                                                          |
| anna-michel.png              | Alternative founder portrait, from https://www.yoona.ai/about                                                                                                                                            |
| volker-issbruecker.png       | Alternative founder portrait, from https://www.yoona.ai/about                                                                                                                                            |

Design references: https://www.artiso.ai/ and https://www.sap.com/germany/index.html. No reference-site code or Artiso/SAP visual assets are included.

## Official Yoona branding

- Branding assets were taken from the logo and favicon references on https://www.yoona.ai/about on 11 November 2026. The downloaded originals are stored locally without redrawing the artwork.
- The footer uses live text for both the small brand name and prominent bottom wordmark, as requested. It does not render a logo image.
- `public/images/brand/yoona-logo-white.png`: official 920 × 212 logo and tagline, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/50cb52de-f236-42fe-b5cd-68e35e6d692b/New+Logo+White.png?format=original. The shared `YoonaLogo` component displays this asset in the header and illustrative workspace. A CSS brightness filter makes the white artwork readable on light surfaces.
- `app/icon.png` and `public/images/brand/yoona-mark.png`: official favicon artwork, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/25b3725e-b243-4ba0-a65a-b68ac911da24/favicon.ico?format=original. The CDN delivers a PNG, retained as PNG for the browser icon and decorative brand mark.
- Headers, the illustrative workspace, and the favicon use official assets. The footer intentionally uses live text.

## Scroll belt and Build film

- `public/images/puffer-colourways.png`: original AI-generated product study. Generated with the built-in imagegen tool; the final prompt is in `docs/jacket-asset-prompt.md`.
- Scroll-change motion reference: https://www.pinterest.com/pin/1093671090781202495/
- `public/videos/build-fashion-film-20s.mp4` and `public/images/build-fashion-poster.jpg`: user-supplied film at https://www.pinterest.com/pin/1001839879579990109/. The pin credits HTHR and Lindsey Schumacher Media. The player links to the original and identifies the source; the film is not presented as Yoona’s own footage. At the user’s request, the closing brand scene was removed, then the film was shortened by a further five seconds. Playback now ends at 20 seconds.

## Fashion collage and popular agents

- `public/images/pinterest-menswear-flatlay.jpg`: user-supplied pin https://www.pinterest.com/pin/1070519773946992300/. The artwork is signed “Styled by Nele.” The whole composition is preserved in the hero, with a link to the original pin.
- Agent names and descriptions were verified against “Our Most Popular Agents” on https://www.yoona.ai/ on 11 November 2026.
- `public/images/agent-trend-forecaster.png`: Yoona’s published trend research screenshot, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/9d26f72a-bf6e-485b-888d-841ee4a613b6/Trend+Forecaster.png
- `public/images/agent-sales-confidence.png`: Yoona’s published trend-fit and attribute analysis example, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/edc86d4a-b6fc-4567-8a3e-19b2c8cac6a4/Product+Optimizer+3.png
- `public/images/agent-product-optimizer.png`: Yoona’s original/optimised product comparison and ranked design variants, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/e3d7b5f5-477e-4aaf-9a73-d4728c7e4423/TF+Evaluator+3.png
- Screenshots are presented as published platform examples with descriptive captions and links to view them at full size. Displayed scores belong to those examples.

## Leadership and team

Names, roles, and portraits were verified against https://www.yoona.ai/about on 11 November 2026. All eight published profiles are included, with the two co-founders first. The source’s “Costumer Success” typo is normalised to “Customer Success”; regional wording is otherwise preserved.

Portraits use the source CDN’s 750px renditions, stored locally in their delivered PNG or WebP format. The larger originals are not shipped.

- `public/images/team/anna-franziska-michel.png`: Anna Franziska Michel, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/de4b791c-be6d-47d5-9133-22e3be7dc531/1.png?format=750w
- `public/images/team/volker-issbruecker.png`: Volker Issbruecker, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/ba4b230e-d410-457e-8939-8d421bee1500/2.png?format=750w
- `public/images/team/luize-ferreira.webp`: Luize Ferreira, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/8c6d9f34-3899-4ceb-bfe1-7731f785e29b/Bildschirmfoto+2026-08-14+um+10.57.55.png?format=750w
- `public/images/team/miriam-barnhart.png`: Miriam Barnhart, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/61a4d730-de61-4621-9e01-f503bcb62802/Bildschirmfoto+2026-08-14+um+11.05.08.png?format=750w
- `public/images/team/elena-nuernberger.webp`: Elena Nürnberger, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/69785580-4346-419b-8456-e1f9478a8343/Bildschirmfoto+2026-08-14+um+10.56.07.png?format=750w
- `public/images/team/melisa-cilli.png`: Melisa Cilli, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/92e7f9b3-e16f-4057-9d11-913b639c0360/Bildschirmfoto+2026-08-14+um+10.57.12.png?format=750w
- `public/images/team/kamran-valijonov.png`: Kamran Valijonov, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/15a49fe7-29bd-4680-b0e5-45357bf155c2/4.png?format=750w
- `public/images/team/sethu-ramanathan.png`: Sethu Ramanathan, https://images.squarespace-cdn.com/content/v1/5ff6cc37e6d81d46bdda981e/69eb3aa5-bc55-475f-ae2f-8c49c2520afc/5.png?format=750w

## Complete press archive

On 4 December 2026, both article sections of https://www.yoona.ai/press were reviewed: 84 cards link to 81 distinct stories. The existing six featured entries are preserved, and 75 archive entries were added. Repeated URLs share one entry; syndicated announcements on different publications retain distinct entries.

The 75 additional card images are downloaded from the original Squarespace CDN artwork at `format=750w` and stored under `public/images/press/archive/`. `docs/press-archive-sources.json` records every local image, original image URL, publication destination, and archive slug. Publisher artwork is displayed with `object-contain` so logos and text remain intact. Total downloaded artwork is approximately 1.8 MB.

Archive headlines and teasers use the actual published press-listing wording. External reading pages use short verbatim publisher excerpts when verified, otherwise the clearly labelled published archive excerpt. No generated summaries are used. Confirmed original publication dates are retained; otherwise entries say “From the archive.” The conference guide remains linked as a living publisher page and is identified as updated over time. Twenty original destinations are retired, expired, redirected away from the story, or repurposed; those entries retain the original URL in the source data and display only the published archive excerpt, without an outbound reading link. Access blocks alone do not mark a source as retired.

### Article reading destinations

All 81 article source hosts were checked on 4 December 2026. One source belongs to Yoona: the October 10, 2023 post “When machines get creative: How AI supports the design process” at https://www.yoona.ai/blog/ai-supports-the-design-process-yoona-ai-design-tool. Its local entry contains all nine original paragraphs, including the quotation, with the original title and author Anna Franziska Michel. Text is extracted from the source article body; only HTML whitespace is normalized. A SHA-256 digest of the paragraph text is retained in `press-archive-sources.json` for verification. It has no outbound “read original” link. The existing card artwork remains unchanged.

Journal cards, floating cards, related links and founder/event features open the local reading preview. Every available external source has its publisher link directly below the excerpt. Forty-nine passages were checked against readable publisher HTML or the public web reader and kept verbatim, without translation, at no more than 25 words each. `publisher-excerpts.json` records their original URLs, selected text, word counts and verification method. The remaining 31 external entries are explicitly labelled as Yoona press-archive excerpts because the relevant original text could not be verified or the destination was retired. Retired sources have no outbound reading link.
