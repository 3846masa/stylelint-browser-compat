/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          forced-color-adjust: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.forced-color-adjust',
        '"forced-color-adjust" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/forced-color-adjust',
      ),
    },
    {
      code: stripIndent`
        #id {
          forced-color-adjust: auto;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.forced-color-adjust.auto',
        '"auto" value specified as forced-color-adjust',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/forced-color-adjust',
      ),
    },
  ],
});
