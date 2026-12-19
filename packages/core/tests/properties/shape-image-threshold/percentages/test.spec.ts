import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 77' }],
  reject: [
    {
      code: stripIndent`
        #id {
          shape-image-threshold: percentages;
        }
      `,
      column: 26,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.shape-image-threshold.percentages',
        '"percentages" value specified as shape-image-threshold',
        'Chrome 77',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-image-threshold',
      ),
    },
  ],
});
