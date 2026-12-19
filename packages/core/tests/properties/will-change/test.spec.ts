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
          will-change: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.will-change',
        '"will-change" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/will-change',
      ),
    },
    {
      code: stripIndent`
        #id {
          will-change: auto;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.will-change.auto',
        '"auto" value specified as will-change',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/will-change',
      ),
    },
  ],
});
