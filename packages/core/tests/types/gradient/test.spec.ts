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
        features: ['types'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: linear-gradient(red, blue); }
      `,
      line: 1,
      column: 25,
      endLine: 1,
      endColumn: 51,
      message: messages.rejected(
        'types.gradient.linear-gradient',
        '"linear-gradient()" function',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/linear-gradient',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { background-image: linear-gradient(red, blue); }
      `,
      line: 1,
      column: 25,
      endLine: 1,
      endColumn: 51,
      message: messages.rejected(
        'properties.background-image.gradients',
        'Gradient function specified as background-image',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient',
        '',
      ),
    },
  ],
});
