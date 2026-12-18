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
          shape-outside: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.shape-outside',
        '"shape-outside" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-outside',
      ),
    },
    {
      code: stripIndent`
        #id {
          shape-outside: none;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.shape-outside.none',
        '"none" value specified as shape-outside',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-outside',
      ),
    },
  ],
});
