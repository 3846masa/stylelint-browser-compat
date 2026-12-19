/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 5.5',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          word-spacing: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.word-spacing',
        '"word-spacing" property',
        'IE 5.5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-spacing',
      ),
    },
    {
      code: stripIndent`
        #id {
          word-spacing: normal;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.word-spacing.normal',
        '"normal" value specified as word-spacing',
        'IE 5.5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-spacing',
      ),
    },
  ],
});
