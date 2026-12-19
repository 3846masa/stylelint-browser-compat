/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    { allow: { features: ['properties.background-image.image-set', 'types.image.image-set'] }, browserslist: 'ie 8' },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-image: url('./image.svg');
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.background-image.svg_images',
        'SVG image as background-image',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-image: image-set(url("./image.png") 1x, url("./image@2x.svg") 2x);
        }
      `,
      line: 2,
      column: 51,
      endLine: 2,
      endColumn: 52,
      message: messages.rejected(
        'types.resolution.x',
        '"x" unit',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/resolution',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-image: image-set(url("./image.png") 1x, url("./image@2x.svg") 2x);
        }
      `,
      line: 2,
      column: 58,
      endLine: 2,
      endColumn: 74,
      message: messages.rejected(
        'properties.background-image.svg_images',
        'SVG image as background-image',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-image: image-set(url("./image.png") 1x, url("./image@2x.svg") 2x);
        }
      `,
      line: 2,
      column: 77,
      endLine: 2,
      endColumn: 78,
      message: messages.rejected(
        'types.resolution.x',
        '"x" unit',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/resolution',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: url('./image.svg');
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.background.SVG_image_as_background',
        'SVG image as background',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: url('./image.svg');
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.background-image.svg_images',
        'SVG image as background-image',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: image-set(url("./image.png") 1x, url("./image@2x.svg") 2x);
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 73,
      message: messages.rejected(
        'properties.background.SVG_image_as_background',
        'SVG image as background',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: image-set(url("./image.png") 1x, url("./image@2x.svg") 2x);
        }
      `,
      line: 2,
      column: 45,
      endLine: 2,
      endColumn: 46,
      message: messages.rejected(
        'types.resolution.x',
        '"x" unit',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/resolution',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: image-set(url("./image.png") 1x, url("./image@2x.svg") 2x);
        }
      `,
      line: 2,
      column: 52,
      endLine: 2,
      endColumn: 68,
      message: messages.rejected(
        'properties.background-image.svg_images',
        'SVG image as background-image',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: image-set(url("./image.png") 1x, url("./image@2x.svg") 2x);
        }
      `,
      line: 2,
      column: 71,
      endLine: 2,
      endColumn: 72,
      message: messages.rejected(
        'types.resolution.x',
        '"x" unit',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/resolution',
      ),
    },
  ],
});
