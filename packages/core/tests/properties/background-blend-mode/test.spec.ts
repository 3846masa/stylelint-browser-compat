/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 34',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-blend-mode: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.background-blend-mode',
        '"background-blend-mode" property',
        'Chrome 34',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-blend-mode',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-blend-mode: normal;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.background-blend-mode.normal',
        '"normal" value specified as background-blend-mode',
        'Chrome 34',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-blend-mode',
      ),
    },
  ],
});
