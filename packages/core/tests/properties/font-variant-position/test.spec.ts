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
          font-variant-position: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.font-variant-position',
        '"font-variant-position" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-position',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-variant-position: normal;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.font-variant-position.normal',
        '"normal" value specified as font-variant-position',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-position',
      ),
    },
  ],
});
