import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-justify'] }, browserslist: 'chrome 144' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-justify: inter-character(1px);
        }
      `,
      column: 17,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-justify.inter-character',
        '"inter-character()" function specified as text-justify',
        'Chrome 144',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-justify',
      ),
    },
  ],
});
