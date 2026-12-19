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
          font-kerning: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.font-kerning',
        '"font-kerning" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-kerning',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-kerning: auto;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.font-kerning.auto',
        '"auto" value specified as font-kerning',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-kerning',
      ),
    },
  ],
});
