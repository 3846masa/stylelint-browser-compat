/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.list-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          list-style: inside;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.list-style.inside',
        '"inside" value specified as list-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style',
      ),
    },
  ],
});
