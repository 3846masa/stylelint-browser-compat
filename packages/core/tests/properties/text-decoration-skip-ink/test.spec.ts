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
          text-decoration-skip-ink: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.text-decoration-skip-ink',
        '"text-decoration-skip-ink" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip-ink',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-decoration-skip-ink: none;
        }
      `,
      line: 2,
      column: 29,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.text-decoration-skip-ink.none',
        '"none" value specified as text-decoration-skip-ink',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip-ink',
      ),
    },
  ],
});
