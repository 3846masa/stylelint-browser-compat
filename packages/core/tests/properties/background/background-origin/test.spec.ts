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
        features: ['properties.background.background-clip'],
      },
      browserslist: 'chrome 20',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background: border-box;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.background.background-origin',
        'Values of background-origin specified as background',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: border-box padding-box;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.background.background-origin',
        'Values of background-origin specified as background',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
  ],
});
