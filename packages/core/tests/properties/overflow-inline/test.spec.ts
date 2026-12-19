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
          overflow-inline: visible;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.overflow-inline',
        '"overflow-inline" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-inline',
      ),
    },
    {
      code: stripIndent`
        #id {
          overflow-inline: visible;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.overflow-inline.visible',
        '"visible" value specified as overflow-inline',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-inline',
      ),
    },
  ],
});
