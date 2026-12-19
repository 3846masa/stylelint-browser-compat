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
        features: ['properties.offset-position'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          offset-position: x-start;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.offset-position.x-start',
        '"x-start" value specified as offset-position',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-position',
      ),
    },
  ],
});
