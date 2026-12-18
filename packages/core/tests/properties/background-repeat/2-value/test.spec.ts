/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          background-repeat: repeat repeat;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.background-repeat.2-value',
        'Different values for x & y directions specified as background-repeat',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: repeat repeat;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.background.repeat',
        '"repeat" value specified as background',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: repeat repeat;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.background-repeat.2-value',
        'Different values for x & y directions specified as background-repeat',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: repeat repeat;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.background.repeat',
        '"repeat" value specified as background',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
  ],
});
