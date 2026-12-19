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
        features: ['properties.border-bottom-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-bottom-width: thick;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.border-bottom-width.thick',
        '"thick" value specified as border-bottom-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-width',
      ),
    },
  ],
});
