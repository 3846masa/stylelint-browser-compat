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
        features: ['properties.text-decoration'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration: grammar-error;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.text-decoration.grammar-error',
        '"grammar-error" value specified as text-decoration',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration',
      ),
    },
  ],
});
