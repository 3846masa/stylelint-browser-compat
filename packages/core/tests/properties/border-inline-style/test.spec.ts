/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 86',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-inline-style: dashed;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.border-inline-style',
        '"border-inline-style" property',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-style',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-inline-style: dashed;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.border-inline-style.dashed',
        '"dashed" value specified as border-inline-style',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-style',
      ),
    },
  ],
});
