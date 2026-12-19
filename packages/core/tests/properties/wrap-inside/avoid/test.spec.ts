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
        features: ['properties.wrap-inside'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          wrap-inside: avoid;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.wrap-inside.avoid',
        '"avoid" value specified as wrap-inside',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/wrap-inside',
      ),
    },
  ],
});
