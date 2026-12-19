import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.overflow-wrap'] }, browserslist: 'firefox 3' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow-wrap: break-word(1px);
        }
      `,
      column: 18,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overflow-wrap.break-word',
        '"break-word()" function specified as overflow-wrap',
        'Firefox 3',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-wrap',
      ),
    },
  ],
});
