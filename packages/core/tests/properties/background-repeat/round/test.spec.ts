/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 29',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-repeat: round;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.background-repeat.round',
        '"round" value specified as background-repeat',
        'Chrome 29',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-repeat: repeat round;
        }
      `,
      line: 2,
      column: 29,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.background-repeat.round',
        '"round" value specified as background-repeat',
        'Chrome 29',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat',
      ),
    },
    // background
    {
      code: stripIndent`
        #id {
          background: round;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.background-repeat.round',
        '"round" value specified as background-repeat',
        'Chrome 29',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: repeat round;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.background-repeat.round',
        '"round" value specified as background-repeat',
        'Chrome 29',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat',
      ),
    },
  ],
});
