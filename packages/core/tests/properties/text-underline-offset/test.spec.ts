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
          text-underline-offset: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.text-underline-offset',
        '"text-underline-offset" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-offset',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-underline-offset: auto;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.text-underline-offset.auto',
        '"auto" value specified as text-underline-offset',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-offset',
      ),
    },
  ],
});
