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
          hyphens: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 10,
      message: messages.rejected(
        'properties.hyphens',
        '"hyphens" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens',
      ),
    },
    {
      code: stripIndent`
        #id {
          hyphens: none;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.hyphens.none',
        '"none" value specified as hyphens',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens',
      ),
    },
  ],
});
