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
          hanging-punctuation: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.hanging-punctuation',
        '"hanging-punctuation" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hanging-punctuation',
      ),
    },
    {
      code: stripIndent`
        #id {
          hanging-punctuation: none;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.hanging-punctuation.none',
        '"none" value specified as hanging-punctuation',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hanging-punctuation',
      ),
    },
  ],
});
