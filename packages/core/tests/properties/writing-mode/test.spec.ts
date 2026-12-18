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
          writing-mode: horizontal-tb;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.writing-mode',
        '"writing-mode" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/writing-mode',
      ),
    },
    {
      code: stripIndent`
        #id {
          writing-mode: horizontal-tb;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.writing-mode.horizontal-tb',
        '"horizontal-tb" value specified as writing-mode',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/writing-mode',
      ),
    },
  ],
});
