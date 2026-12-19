/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          shape-image-threshold: 0.7;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.shape-image-threshold',
        '"shape-image-threshold" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-image-threshold',
      ),
    },
  ],
});
