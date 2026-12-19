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
        features: ['properties.border-top-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-top-width: thick;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.border-top-width.thick',
        '"thick" value specified as border-top-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-width',
      ),
    },
  ],
});
