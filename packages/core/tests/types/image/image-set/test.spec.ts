/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.background-image.image-set'] }, browserslist: 'chrome 20' }],
  reject: [
    {
      code: stripIndent`
        #id {
          background-image: image-set(url("./image.jpg") 1x, url("./image@2x.jpg") 2x);
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 79,
      message: messages.partiallySupported(
        'types.image.image-set',
        '"image-set()" function',
        'Chrome 20',
        'Support for <code>url</code> images only and <code>x</code> is the only supported resolution unit.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/image/image-set',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-image: image-set(url("./image.jpg") 1x, url("./image@2x.jpg") 2x);
        }
      `,
      line: 2,
      column: 51,
      endLine: 2,
      endColumn: 52,
      message: messages.rejected(
        'types.resolution.x',
        '"x" unit',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/resolution',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-image: image-set(url("./image.jpg") 1x, url("./image@2x.jpg") 2x);
        }
      `,
      line: 2,
      column: 77,
      endLine: 2,
      endColumn: 78,
      message: messages.rejected(
        'types.resolution.x',
        '"x" unit',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/resolution',
      ),
    },
  ],
});
