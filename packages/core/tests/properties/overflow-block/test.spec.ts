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
          overflow-block: visible;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.overflow-block',
        '"overflow-block" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-block',
      ),
    },
    {
      code: stripIndent`
        #id {
          overflow-block: visible;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.overflow-block.visible',
        '"visible" value specified as overflow-block',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-block',
      ),
    },
  ],
});
