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
          font-optical-sizing: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.font-optical-sizing',
        '"font-optical-sizing" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-optical-sizing',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-optical-sizing: none;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.font-optical-sizing.none',
        '"none" value specified as font-optical-sizing',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-optical-sizing',
      ),
    },
  ],
});
