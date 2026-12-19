/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.background'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background: text;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.background.text',
        '"text" value specified as background',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: text;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.background-clip.text',
        '"text" value specified as background-clip',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-clip',
      ),
    },
  ],
});
