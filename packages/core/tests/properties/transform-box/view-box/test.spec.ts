import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.transform-box'] }, browserslist: 'chrome 63' }],
  reject: [
    {
      code: stripIndent`
        #id {
          transform-box: view-box(1px);
        }
      `,
      column: 18,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.transform-box.view-box',
        '"view-box()" function specified as transform-box',
        'Chrome 63',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-box',
      ),
    },
  ],
});
