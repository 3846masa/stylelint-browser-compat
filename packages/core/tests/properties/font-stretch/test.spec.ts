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
          font-stretch: ultra-condensed;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.font-stretch',
        '"font-stretch" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-stretch',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-stretch: ultra-condensed;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.font-stretch.ultra-condensed',
        '"ultra-condensed" value specified as font-stretch',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-stretch',
      ),
    },
  ],
});
