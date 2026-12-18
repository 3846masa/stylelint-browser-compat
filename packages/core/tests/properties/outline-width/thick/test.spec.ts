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
        features: ['properties.outline-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          outline-width: thick;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.outline-width.thick',
        '"thick" value specified as outline-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-width',
      ),
    },
  ],
});
