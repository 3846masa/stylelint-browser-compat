/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 9',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-fill-mode: forwards;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.animation-fill-mode',
        '"animation-fill-mode" property',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-fill-mode',
      ),
    },
    {
      code: stripIndent`
        #id {
          animation-fill-mode: forwards;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.animation-fill-mode.forwards',
        '"forwards" value specified as animation-fill-mode',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-fill-mode',
      ),
    },
  ],
});
