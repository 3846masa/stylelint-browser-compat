import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-optical-sizing'] }, browserslist: 'chrome 78' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-optical-sizing: none(1px);
        }
      `,
      column: 24,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-optical-sizing.none',
        '"none()" function specified as font-optical-sizing',
        'Chrome 78',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-optical-sizing',
      ),
    },
  ],
});
