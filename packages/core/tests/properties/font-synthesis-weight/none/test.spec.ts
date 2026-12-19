import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-synthesis-weight'] }, browserslist: 'chrome 96' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-synthesis-weight: none(1px);
        }
      `,
      column: 26,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-synthesis-weight.none',
        '"none()" function specified as font-synthesis-weight',
        'Chrome 96',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-weight',
      ),
    },
  ],
});
