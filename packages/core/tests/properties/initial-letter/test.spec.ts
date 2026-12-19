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
          initial-letter: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.initial-letter',
        '"initial-letter" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/initial-letter',
      ),
    },
    {
      code: stripIndent`
        #id {
          initial-letter: normal;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.initial-letter.normal',
        '"normal" value specified as initial-letter',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/initial-letter',
      ),
    },
  ],
});
