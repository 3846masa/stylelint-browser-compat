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
        features: ['properties.border-inline-start-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-inline-start-width: thick;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.border-inline-start-width.thick',
        '"thick" value specified as border-inline-start-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-width',
      ),
    },
  ],
});
