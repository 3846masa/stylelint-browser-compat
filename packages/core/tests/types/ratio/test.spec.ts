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
        #id { aspect-ratio: 16/9; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected(
        'properties.aspect-ratio',
        '"aspect-ratio" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { aspect-ratio: 16/9; }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 23,
      message: messages.rejected(
        'types.ratio',
        'ratio value',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/ratio',
        '',
      ),
    },
  ],
});
