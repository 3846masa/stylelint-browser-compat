import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.transform-origin'] }, browserslist: 'firefox 3' }],
  reject: [
    {
      code: stripIndent`
        #id {
          transform-origin: top(1px);
        }
      `,
      column: 21,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.transform-origin.top',
        '"top()" function specified as transform-origin',
        'Firefox 3',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-origin',
      ),
    },
  ],
});
