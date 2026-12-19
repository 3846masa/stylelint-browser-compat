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
        features: ['properties.object-position'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          object-position: y-start;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.object-position.y-start',
        '"y-start" value specified as object-position',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-position',
      ),
    },
  ],
});
