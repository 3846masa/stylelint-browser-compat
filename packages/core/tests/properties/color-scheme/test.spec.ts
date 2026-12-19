/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 80' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color-scheme: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.color-scheme',
        '"color-scheme" property',
        'Chrome 80',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme',
      ),
    },
    {
      code: stripIndent`
        #id {
          color-scheme: normal;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.color-scheme.normal',
        '"normal" value specified as color-scheme',
        'Chrome 80',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme',
      ),
    },
  ],
});
