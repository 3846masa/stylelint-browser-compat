import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.stroke-dasharray'] }, browserslist: 'safari 3.2' }],
  reject: [
    {
      code: stripIndent`
        #id {
          stroke-dasharray: none(1px);
        }
      `,
      column: 21,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.stroke-dasharray.none',
        '"none()" function specified as stroke-dasharray',
        'Safari 3.2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-dasharray',
      ),
    },
  ],
});
