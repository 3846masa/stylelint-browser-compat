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
          font-variation-settings: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.font-variation-settings',
        '"font-variation-settings" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variation-settings',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-variation-settings: normal;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.font-variation-settings.normal',
        '"normal" value specified as font-variation-settings',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variation-settings',
      ),
    },
  ],
});
