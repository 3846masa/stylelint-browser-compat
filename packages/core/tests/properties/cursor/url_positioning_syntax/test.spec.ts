/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.cursor'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          cursor: url(cursor.png) 1 2, auto;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.cursor.url_positioning_syntax',
        'url() positioning syntax',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor',
      ),
    },
  ],
});
