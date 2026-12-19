/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 48',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-position-x: center;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.background-position-x',
        '"background-position-x" property',
        'Firefox 48',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-x',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-position-x: center;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.background-position-x.center',
        '"center" value specified as background-position-x',
        'Firefox 48',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-x',
      ),
    },
  ],
});
