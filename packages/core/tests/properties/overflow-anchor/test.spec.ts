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
          overflow-anchor: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.overflow-anchor',
        '"overflow-anchor" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-anchor',
      ),
    },
    {
      code: stripIndent`
        #id {
          overflow-anchor: auto;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.overflow-anchor.auto',
        '"auto" value specified as overflow-anchor',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-anchor',
      ),
    },
  ],
});
