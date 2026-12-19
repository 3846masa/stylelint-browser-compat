import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.overflow-x'] }, browserslist: 'firefox 3' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow-x: auto(1px);
        }
      `,
      column: 15,
      endColumn: 24,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overflow-x.auto',
        '"auto()" function specified as overflow-x',
        'Firefox 3',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-x',
      ),
    },
  ],
});
