import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.shape-outside'] }, browserslist: 'chrome 36' }],
  reject: [
    {
      code: stripIndent`
        #id {
          shape-outside: polygon;
        }
      `,
      column: 18,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.shape-outside.polygon',
        '"polygon" value specified as shape-outside',
        'Chrome 36',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/polygon',
      ),
    },
  ],
});
