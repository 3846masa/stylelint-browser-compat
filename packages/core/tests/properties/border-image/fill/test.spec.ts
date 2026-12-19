/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 15' }],
  reject: [
    {
      code: stripIndent`
        #id {
          border-image: fill(1px);
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.border-image.fill',
        '"fill()" function specified as border-image',
        'Chrome 15',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-image: fill(1px);
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.border-image.optional_border_image_slice',
        'optional border-image-slice in border-image',
        'Chrome 15',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image',
      ),
    },
  ],
});
